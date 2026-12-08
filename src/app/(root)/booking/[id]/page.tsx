import { Suspense } from "react";
import { IService } from "@/type/service";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import BookingForm from "@/components/BookingForm";

interface BookingPageProps {
  params: Promise<{ id: string }>;
}

const BookingContent = async ({ params }: BookingPageProps) => {
   //await connection();

   const { id } = await params;

   if (!id || id === "undefined") {
     notFound();
   }

   // Get logged-in user
   const reqHeaders = await headers();

   const session = await auth.api.getSession({
     headers: reqHeaders,
   });

   if (!session?.user) {
     redirect(`/sign-in?redirectTo=/booking/${id}`);
   }

  // The backend's /service/:id endpoint is protected and expects the
  // better-auth session token in the Authorization header.
  const token = session.session?.token;

  let res: Response;

  try {
    res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/service/${id}`, {
      cache: "no-store",
      headers: token ? { authorization: `Bearer ${token}` } : undefined,
    });
  } catch (error) {
    console.error("Failed to reach the services API:", error);

    return (
      <section className="min-h-screen bg-gray-50 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-2xl font-semibold text-gray-800">
            Unable to load booking details
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            The service API is unreachable right now. Please try again later.
          </p>
        </div>
      </section>
    );
  }

  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    throw new Error(`Failed to fetch service details (${res.status})`);
  }

  const result = await res.json();
  const service: IService = result.data ?? result;


   const user = {
     id: session.user.id,
     name: session.user.name,
     email: session.user.email,
   };

  return <BookingForm service={service} user={user}/>;
};

const BookingPage = (props: BookingPageProps) => {
  return (
    <Suspense fallback={<p>Loading booking page...</p>}>
      <BookingContent params={props.params} />
    </Suspense>
  );
};

export default BookingPage;
