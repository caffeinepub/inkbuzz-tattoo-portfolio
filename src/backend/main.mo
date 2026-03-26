import Array "mo:base/Array";
import Time "mo:base/Time";

actor {
  public type Booking = {
    id: Nat;
    name: Text;
    phone: Text;
    tattooIdea: Text;
    preferredDate: Text;
    createdAt: Int;
  };

  stable var bookings: [Booking] = [];
  stable var nextId: Nat = 1;

  public func submitBooking(name: Text, phone: Text, tattooIdea: Text, preferredDate: Text): async Nat {
    let booking: Booking = {
      id = nextId;
      name = name;
      phone = phone;
      tattooIdea = tattooIdea;
      preferredDate = preferredDate;
      createdAt = Time.now();
    };
    bookings := Array.append(bookings, [booking]);
    nextId += 1;
    booking.id
  };

  public query func getBookings(): async [Booking] {
    bookings
  };
}
