// import { COLORS } from "../assests/data";
// import { useIsMobile } from "../hooks/useIsMobile.tsx";
// import { ExpCard } from "./ExpCard.tsx";
// import { SectionHeader } from "./SectionHeader.tsx";

// export function ExperienceSection() {
//   const isMobile = useIsMobile();
//   return (
//     <>
//       <SectionHeader num="01">WORK HISTORY (I HAVE RECEIPTS)</SectionHeader>
//       <div
//         style={{
//           display: "grid",
//           gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
//           borderBottom: `6px solid ${COLORS.black}`,
//         }}
//       >
//         <ExpCard
//           company="EVFY"
//           role="Full-Stack Developer · Full-Time · Still Alive"
//           bullets={[
//             "Built production-grade MERN apps that actually work in prod (revolutionary)",
//             "Pushed Lighthouse from 33 → 85+ (it was a crime scene before)",
//             "Hit 100/100 SEO. Google now sends personal thank-you notes.",
//             "Integrated Typesense Cloud so search actually finds things",
//             "Real-time blog features: comments, views, reviews — users engaged",
//             "Switched Redux → Zustand. Boilerplate went extinct. Good riddance.",
//             "Google Ads + analytics → money appeared. Magic.",
//             "Deployed on Vercel & AWS EC2. Both survived.",
//             "Maintained legacy code without crying. Much respect earned.",
//             "Add google adsense and analytics to existing sites without breaking them. A true test of skill and patience.",
//           ]}
//           confession="Spent 3 days debugging a bug that was a missing semicolon. The code is fine. I am not."
//           borderRight={!isMobile}
//         />
//         <ExpCard
//           company={"GOYA\nBOOKING"}
//           role="Frontend Freelancer · Flights, Hotels, But Make It Fast"
//           bullets={[
//             "Built flight and hotel booking app in React.js + Tailwind",
//             "State managed via LocalStorage/SessionStorage (very scrappy, very works)",
//             "Live flight search + dynamic fares via real APIs (real planes, real prices)",
//             "Live hotel search + dynamic pricing via real APIs (real hotels, real prices)",
//             "LCC & non-LCC airline filtering logic — it's complicated, it works",
//             "Conversion-optimized UI/UX — users actually booked things",
//             "Deployed on Hostinger — uptime maintained, dignity intact",
//           ]}
//           confession="Users complained the app was 'too fast.' First and only time that was a complaint."
//         />
//       </div>
//     </>
//   );
// }

import { COLORS } from "../assests/data";
import { useIsMobile } from "../hooks/useIsMobile.tsx";
import { ExpCard } from "./ExpCard.tsx";
import { SectionHeader } from "./SectionHeader.tsx";

export function ExperienceSection() {
  const isMobile = useIsMobile();

  return (
    <>
      <SectionHeader num="01">
        WORK HISTORY (BUILT THINGS, FIXED THINGS, SHIPPED THINGS)
      </SectionHeader>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
          borderBottom: `6px solid ${COLORS.black}`,
        }}
      >
        {/* EVFY */}
        <ExpCard
          company="EVFY"
          role="Full-Stack Developer · Full-Time · Still Shipping"
          bullets={[
            "Developed and maintained production web applications using the MERN stack.",
            "Improved website performance, taking Lighthouse scores from 33 to 85+.",
            "Worked on SEO optimization, achieving 100/100 SEO scores on tested pages.",
            "Integrated Typesense Cloud to deliver faster and more relevant search experiences.",
            "Built and maintained blog features, including comments, views, and reviews.",
            "Migrated application state management from Redux to Zustand for a simpler architecture.",
            "Integrated Google Analytics and Google Ads tracking into existing applications.",
            "Implemented Google AdSense while maintaining existing website functionality.",
            "Worked on deployment and production maintenance across Vercel and AWS EC2.",
            "Maintained legacy codebases, debugged production issues, and improved existing features.",
          ]}
          confession="Sometimes the hardest production bug isn't a complex algorithm. It's one tiny thing hiding in thousands of lines of code."
          borderRight={!isMobile}
        />

        {/* GOYA BOOKING */}
        <ExpCard
          company={"GOYA\nBOOKING"}
          role="Frontend Developer · Freelance · Travel Tech"
          bullets={[
            "Developed a travel booking platform covering Flights, Hotels, and Bus bookings.",
            "Built responsive interfaces using React.js, TypeScript, Vite, and Tailwind CSS.",
            "Integrated backend REST APIs for flight search, hotel search, fare details, and booking workflows.",
            "Implemented flight search and booking flows with dynamic fares and airline information.",
            "Developed airline filtering, stop filtering, departure/arrival filtering, and price filtering.",
            "Built a 30-day flight price calendar using dynamic fare data from backend APIs.",
            "Implemented passenger management, fare selection, baggage, meals, and seat selection.",
            "Developed hotel search, room selection, guest management, and booking-related interfaces.",
            "Used LocalStorage and SessionStorage to preserve search, traveller, and booking information.",
            "Integrated TBO hotel booking APIs and worked through IP whitelisting and live credential requirements.",
            "Worked on SEO architecture, dynamic sitemaps, canonical URLs, structured data, and FAQ schema.",
            "Implemented server-side rendering strategies to improve search engine accessibility.",
            "Integrated Google Analytics, Google Ads, and Meta Pixel tracking.",
            "Deployed and maintained the frontend through Hostinger and GitHub Actions.",
          ]}
          confession="Travel booking sounds simple until you have to handle multiple passengers, fare rules, baggage, seats, and APIs that all have different opinions."
        />

        {/* MNR CONSTRUCTION */}
        <ExpCard
          company={"MNR\nCONSTRUCTION"}
          role="Full-Stack Developer · Backend, Frontend & Automation"
          bullets={[
            "Developing a construction operations management platform using Next.js 16 and Payload CMS.",
            "Built backend functionality using Payload CMS, MongoDB, and TypeScript.",
            "Designed and managed collections for Users, Groups, Tasks, Media, and Conversations.",
            "Implemented task management workflows with task numbers, assignments, statuses, and completion tracking.",
            "Developed role-based access logic for administrators, managers, and employees.",
            "Built operational dashboard components for daily progress, weekly progress, group progress, workforce, and timelines.",
            "Integrated WhatsApp Cloud API for automated task reminders and employee notifications.",
            "Implemented incoming WhatsApp webhook processing to identify employee replies and associate them with tasks.",
            "Integrated Google Gemini AI to classify employee responses into completed, issue, delay, and in-progress intents.",
            "Implemented automated task status updates based on classified employee responses.",
            "Developed scheduled task reminder functionality using cron jobs and the Asia/Kolkata timezone.",
            "Integrated WhatsApp message templates for task reminders and manager issue notifications.",
            "Worked on conversation tracking, message status updates, and webhook handling.",
            "Implemented Payload CMS admin customization, including custom dashboard navigation.",
            "Handled production configuration, environment variables, deployment, and debugging.",
          ]}
          confession="The goal was simple: let people update construction tasks through WhatsApp. The implementation involved AI, webhooks, cron jobs, database updates, and a lot of debugging."
        />
      </div>
    </>
  );
}
