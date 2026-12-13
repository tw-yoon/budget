import Foundation
import SwiftUI

/// A list's new id order after a drag (`ForEach.onMove`) over only some of
/// its rows — the rest (accounts hidden on this phone) keep their places,
/// and the moved rows fill the places the shown rows had. The web's
/// useDragOrder (../src/components/useDragOrder.tsx) saves the same whole
/// list to PUT …/order.
enum ReorderIDs {
  static func move(
    all: [String], shown: [String], from source: IndexSet, to destination: Int
  ) -> [String] {
    var moved = shown
    moved.move(fromOffsets: source, toOffset: destination)
    let shownSet = Set(shown)
    var next = moved.makeIterator()
    return all.map { shownSet.contains($0) ? (next.next() ?? $0) : $0 }
  }

  /// `items` in the order of `ids`; any not named keep their order after.
  static func ordered<T>(_ items: [T], by ids: [String], id: (T) -> String) -> [T] {
    let byId = Dictionary(items.map { (id($0), $0) }, uniquingKeysWith: { first, _ in first })
    let named = ids.compactMap { byId[$0] }
    let idSet = Set(ids)
    return named + items.filter { !idSet.contains(id($0)) }
  }
}

extension AccountsResponse {
  /// The same data with one group's accounts in a new order.
  func reordering(group type: String, ids: [String]) -> AccountsResponse {
    AccountsResponse(
      groups: groups.map { g in
        g.type != type
          ? g
          : AccountGroup(
            type: g.type, label: g.label, subtotal: g.subtotal, isLiability: g.isLiability,
            accounts: ReorderIDs.ordered(g.accounts, by: ids, id: \.id))
      },
      summary: summary)
  }
}

extension ConnectionsResponse {
  /// The same data with the banks in a new order.
  func reordering(banks ids: [String]) -> ConnectionsResponse {
    ConnectionsResponse(
      groups: groups, banks: ReorderIDs.ordered(banks, by: ids, id: \.itemId),
      debitCards: debitCards)
  }
}
