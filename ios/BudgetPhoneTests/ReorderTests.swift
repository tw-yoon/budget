import Foundation
import Testing
@testable import BudgetPhone

/// Drag-to-reorder on Accounts and Connections: the id math, and the exact
/// PUT each …/order route gets (the same calls the web makes).
struct ReorderIDsTests {
  @Test func moveWithEveryRowShown() {
    let all = ["a", "b", "c"]
    #expect(ReorderIDs.move(all: all, shown: all, from: [0], to: 3) == ["b", "c", "a"])
    #expect(ReorderIDs.move(all: all, shown: all, from: [2], to: 0) == ["c", "a", "b"])
  }

  @Test func hiddenRowsKeepTheirPlaces() {
    // "b" is hidden on this phone; moving "d" to the top leaves it second.
    let next = ReorderIDs.move(all: ["a", "b", "c", "d"], shown: ["a", "c", "d"], from: [2], to: 0)
    #expect(next == ["d", "b", "a", "c"])
  }

  @Test func orderedPutsUnnamedItemsLast() {
    #expect(ReorderIDs.ordered(["x", "y", "z"], by: ["z", "x"], id: { $0 }) == ["z", "x", "y"])
  }
}

extension StubbedNetworkTests {
  @Suite(.serialized)
  struct ReorderAPITests {
    let base = URL(string: "http://budget-mac.local:3000")!

    func client() -> APIClient {
      APIClient(baseURL: base, session: StubURLProtocol.session { _ in (200, Data(#"{"ok":true}"#.utf8)) })
    }

    func sent() throws -> (URLRequest, NSDictionary) {
      #expect(StubURLProtocol.requests.count == 1)
      let r = try #require(StubURLProtocol.requests.first)
      let data = try #require(StubURLProtocol.body(of: r))
      return (r, try #require(try JSONSerialization.jsonObject(with: data) as? NSDictionary))
    }

    @Test func accountsOrderSendsTheIds() async throws {
      try await client().reorderAccounts(ids: ["a2", "a1"])
      let (r, body) = try sent()
      #expect(r.httpMethod == "PUT")
      #expect(r.url?.path() == "/api/accounts/order")
      #expect(body == ["ids": ["a2", "a1"]] as NSDictionary)
    }

    @Test func banksOrderSendsTheItemIds() async throws {
      try await client().reorderBanks(itemIds: ["item-2", "item-1"])
      let (r, body) = try sent()
      #expect(r.httpMethod == "PUT")
      #expect(r.url?.path() == "/api/plaid/items/order")
      #expect(body == ["ids": ["item-2", "item-1"]] as NSDictionary)
    }
  }
}
