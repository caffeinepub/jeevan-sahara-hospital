import Order "mo:core/Order";
import Array "mo:core/Array";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

actor {
  type Appointment = {
    name : Text;
    phone : Text;
    date : Text;
    message : Text;
    submittedBy : Principal;
  };

  module Appointment {
    public func compare(a1 : Appointment, a2 : Appointment) : Order.Order {
      Text.compare(a1.date, a2.date);
    };
  };

  let appointments = List.empty<Appointment>();

  public shared ({ caller }) func createAppointment(name : Text, phone : Text, date : Text, message : Text) : async () {
    let appointment : Appointment = {
      name;
      phone;
      date;
      message;
      submittedBy = caller;
    };
    appointments.add(appointment);
  };

  public query ({ caller }) func getAppointments() : async [Appointment] {
    appointments.toArray().sort();
  };
};
