import { useSession } from '@/lib/auth-client';

import { auth } from "./auth";
import { redirect } from "next/navigation";
import { headers } from 'next/headers';

export const getSession = async () => {
  "use session";
  const session = auth.api.getSession({
    headers: await headers(),
  });
  return session;
};

export const getToken = async () => {
  const session = await getSession();
  if (!session || session.session?.token) {
    redirect("/");

    //  "/unauthorized";
  }
  return session.session.token;
};

export const authFetch = async (api: string) => {
  const token = await getToken();
  const res = await fetch(api, {
    headers: {
      authorization: `Bearer ${token}`,
    },
  });
  return res;
};

// export const getUseSession = async () => {
//   return await authClient.getSession();
// };

// export const getUseToken = async () => {
//   const userSession= await getUseSession();
//    const token = userSession.data?.session?.token;
//    if (!token) {
//      //redirect("/");

//      //  "/unauthorized";
//    }
//    return token;
// };

// export const authUserFetch = async (api: string) => {
//   const token = await getUseToken();
//   const res = await fetch(api, {
//     headers: {
//       authorization: `Bearer ${token}`,
//     },
//   });
//   return res;
// };

