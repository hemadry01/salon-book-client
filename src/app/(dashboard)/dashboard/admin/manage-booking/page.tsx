import BookingManagement from "@/components/dashboard/admin/BookingManagement";
import { IBooking } from "@/type/booking";
import React, { Suspense } from "react";

const BookingContent = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/bookings`, {
    cache: "no-store",
  });

  const data = await res.json();
  const bookData: IBooking[] = data.bookings || [];

  return <BookingManagement bookings={bookData} />;
};

const BookingPage = () => {
  return (
    <div>
      <Suspense fallback={<p>Loading bookings...</p>}>
        <BookingContent />
      </Suspense>
    </div>
  );
};

export default BookingPage;
