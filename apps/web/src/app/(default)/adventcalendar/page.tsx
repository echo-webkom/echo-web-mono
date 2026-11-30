import { Banner } from "./_components/Banner";
import Kalender from "./_components/Kalender";

export default function Adventcalendar() {
  return (
    <>
      <Banner />
      <main className="min-h-screen bg-white p-4 dark:bg-black">
        <div>
          <h1 className="text-3x1 mb-4 text-center text-xl font-bold text-[#a84d45]">
            Julekalender
          </h1>
          <p></p>
          <div className="mx-auto max-w-3xl">
            <Kalender />
          </div>
        </div>
      </main>
    </>
  );
}
