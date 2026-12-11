"use client";

import FormfacadeEmbed from "@formfacade/embed-react";
import { useRouter } from "next/navigation";

export default function ClubForm() {
  const router = useRouter();
  return (
    <FormfacadeEmbed
      formFacadeURL="https://formfacade.com/include/100505887961654228177/form/1FAIpQLSf_VvVvYthmVvlP5tCSJlZawbcSBxBOJSlGa8iXW8a74DaBpQ/classic.js/?div=ff-compose"
      onSubmitForm={() => router.push("/clubs/apply/thank-you")}
    />
  );
}
