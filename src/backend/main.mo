import Map "mo:core/Map";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Principal "mo:core/Principal";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";

actor {
  let adminId = Principal.fromText("2vxsx-fae");

  type ContactMessage = {
    name : Text;
    email : Text;
    message : Text;
  };

  module ContactMessage {
    public func compare(a : ContactMessage, b : ContactMessage) : Order.Order {
      Text.compare(a.name, b.name);
    };
  };

  let contactMessages = Map.empty<Nat, ContactMessage>();
  var nextContactMessageId = 0;

  public shared ({ caller }) func submitContactMessage(input : ContactMessage) : async () {
    let id = nextContactMessageId;
    nextContactMessageId += 1;
    contactMessages.add(id, input);
  };

  public query ({ caller }) func getAllContactMessages() : async [ContactMessage] {
    if (caller != adminId) { Runtime.trap("Only admin can retrieve contact messages.") };
    contactMessages.values().toArray().sort();
  };
};
