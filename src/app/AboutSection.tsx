import { CircleArrowRight, MapPin, Plane, Sparkles, UserRound } from "lucide-react";

export default function AboutSection() {
  return (
    <main className="min-h-screen w-full bg-[#f2f3f3] px-4 py-8 sm:px-6 md:px-8">
      <section className="mx-auto w-full max-w-[980px] rounded-[2px] bg-[#eef2f1] px-4 pt-6 sm:px-6 md:px-8 md:pt-8">
        <div className="grid gap-4 lg:grid-cols-[1.03fr_1fr]">
          <div>
            <div className="mb-2 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[#143d38]">
              <Sparkles className="h-2.5 w-2.5" />
              About Us
            </div>

            <h1 className="max-w-[400px] font-[Georgia,serif] text-[50px] leading-[0.93] text-[#111] sm:text-[56px]">
              Your Trusted Travel
              Partner For You
            </h1>

            <p className="mt-4 max-w-[360px] text-[10px] leading-4 text-[#8e9794]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, Ut elit tellus, luctus nec
              ullamcorper mattis, pulvinar dapibus leo.
            </p>

            <div className="relative mt-5 overflow-visible">
              <div className="overflow-hidden rounded-[10px]">
                <img
                  src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=1300&q=80"
                  alt="Santorini view"
                  className="h-[210px] w-full object-cover sm:h-[230px]"
                />
              </div>

              <article className="absolute bottom-[-20px] left-1/2 w-[240px] -translate-x-1/2 rounded-[10px] border-[3px] border-[#ecf3f1] bg-[#0a3b36] p-3.5 text-white shadow-[0_12px_22px_rgba(0,0,0,0.28)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-1 -z-10 rounded-[12px] border-2 border-white rotate-[-3deg]"
                />
                <p className="text-[11px] font-semibold leading-none">Your Trusted Travel Partner.</p>
                <p className="mt-2 text-[8.5px] leading-4 text-[#c4d3d0]">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec
                  ullamcorper mattis, pulvinar dapibus leo.
                </p>

                <div className="mt-2.5 flex items-center gap-2">
                  <span className="flex h-6.5 w-6.5 items-center justify-center rounded-full bg-[#d6e9e5] text-[#0a3b36]">
                    <UserRound className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold leading-none text-[#f4f9f8]">Sunny Melon</p>
                    <p className="mt-0.5 text-[8.5px] text-[#c4d3d0]">Travel Planner</p>
                  </div>
                  <span className="ml-auto text-[20px] font-semibold leading-none text-[#d9e4e2]">99</span>
                </div>
              </article>
            </div>
            <div className="h-7" />
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="overflow-hidden rounded-[8px]">
                <img
                  src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=900&q=80"
                  alt="Woman traveler"
                  className="h-[120px] w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-[8px]">
                <img
                  src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80"
                  alt="Sea island"
                  className="h-[120px] w-full object-cover"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <article className="rounded-[8px] bg-white p-3">
                <div className="mb-2 inline-flex items-center gap-1 rounded-full bg-[#0f5a4f] px-3 py-1 text-[10px] font-semibold text-white">
                  <MapPin className="h-3 w-3" />
                  Our Vision
                </div>
                <p className="text-[9.5px] leading-4 text-[#8e9794]">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec
                  ullamcorper mattis, pulvinar dapibus leo.
                </p>
              </article>

              <article className="rounded-[8px] bg-white p-3">
                <div className="mb-2 inline-flex items-center gap-1 rounded-full bg-[#0f5a4f] px-3 py-1 text-[10px] font-semibold text-white">
                  <MapPin className="h-3 w-3" />
                  Our Mission
                </div>
                <p className="text-[9.5px] leading-4 text-[#8e9794]">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec
                  ullamcorper mattis, pulvinar dapibus leo.
                </p>
              </article>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <article className="rounded-[8px] bg-white p-3.5">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0f5a4f] text-white">
                    <UserRound className="h-3.5 w-3.5" />
                  </span>
                  <p className="text-[30px] font-semibold leading-none text-[#1d2928]">20+</p>
                </div>
                <p className="mt-1 text-[11px] font-semibold text-[#2e3a39]">Travel Experience</p>
              </article>

              <article className="rounded-[8px] bg-white p-3.5">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0f5a4f] text-white">
                    <MapPin className="h-3.5 w-3.5" />
                  </span>
                  <p className="text-[30px] font-semibold leading-none text-[#1d2928]">50+</p>
                </div>
                <p className="mt-1 text-[11px] font-semibold text-[#2e3a39]">Destinations Covered</p>
              </article>
            </div>

            <p className="text-[10px] leading-4 text-[#8e9794]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec
              ullamcorper mattis, pulvinar dapibus leo.
            </p>

            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full bg-[#0f5a4f] px-4 py-1.5 text-[10px] font-semibold text-white"
            >
              More About Us
              <span className="rounded-full bg-white text-[#0f5a4f]">
                <CircleArrowRight className="h-4 w-4" />
              </span>
            </button>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-[#e1e7e5] bg-[#e8eeee] px-2 py-3 sm:px-4">
          <div className="relative hidden h-10 w-28 sm:block">
            <Plane className="absolute left-2 top-0.5 h-6 w-6 rotate-[-24deg] text-[#0f4a43]" />
            <svg className="absolute inset-0" viewBox="0 0 120 42" fill="none" aria-hidden="true">
              <path
                d="M6 28 C 24 8, 36 42, 57 23 S 90 7, 116 26"
                stroke="#6f7c79"
                strokeWidth="1.2"
                strokeDasharray="2.5 3.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </section>
    </main>
  );
}
