
"use client";

import { useRouter } from "next/navigation";

export default function BiographySection() {
  const router = useRouter();

  return (
    <section className="rounded-xl bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-xl font-semibold text-black">
        Biographie
      </h2>

      <textarea
        rows={9}
        placeholder="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar. Eu varius sed ut libero ut bibendum. Posuere non auctor scelerisque donec cursus turpis in gravida."
        className="w-full resize-none rounded-lg border border-[#D9D9D9] px-4 py-3 text-sm leading-6 text-black outline-none placeholder:text-black focus:border-[#0092E4]"
      />

      <button
        type="button"
        onClick={() => router.push("/login")}
        className="mt-5 rounded-lg bg-[#0092E4] px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0081CA]"
      >
        Enregistrer
      </button>
    </section>
  );
}
