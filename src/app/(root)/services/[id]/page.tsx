import ServiceDetail from "@/components/ServiceDetail";
import { IService } from "@/type/service";
import React, { Suspense } from "react";
import { connection } from "next/server";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/lib/auth";

interface IServicedetailProps {
  params: Promise<{ id: string }>;
}

const ServiceContent = async ({ params }: IServicedetailProps) => {
  const { id } = await params;

  await connection();

  if (!id || id === "undefined") {
    notFound();
  }

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect(`/sign-in?redirectTo=/services/${id}`);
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
            Unable to load service details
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
  const serviceDetail: IService = result.data ?? result;

  return <ServiceDetail serviceDetail={serviceDetail} />;
};

const Page = (props: IServicedetailProps) => {
  return (
    <Suspense fallback={<p>Loading service details...</p>}>
      <ServiceContent params={props.params} />
    </Suspense>
  );
};

export default Page;
