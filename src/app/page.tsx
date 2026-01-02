import { Cover } from "@/components/sections/Cover";
import { TheObservation } from "@/components/sections/TheObservation";
import { TheInvisibleProblem } from "@/components/sections/TheInvisibleProblem";
import { ThePostulate } from "@/components/sections/ThePostulate";
import { Philosophy } from "@/components/sections/Philosophy";
import { HumanDimension } from "@/components/sections/HumanDimension";
import { IntergenerationalResponsibility } from "@/components/sections/IntergenerationalResponsibility";
import { ImpactModel } from "@/components/sections/ImpactModel";
import { Positioning } from "@/components/sections/Positioning";
import { FinalStatement } from "@/components/sections/FinalStatement";

export default function Home() {
  return (
    <main className="h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth flex flex-col w-full bg-background text-foreground selection:bg-sinntrag-red selection:text-background">
      <div className="h-screen snap-start">
        <Cover />
      </div>
      <div className="h-screen snap-start">
        <TheObservation />
      </div>
      <div className="h-screen snap-start">
        <TheInvisibleProblem />
      </div>
      <div className="h-screen snap-start">
        <ThePostulate />
      </div>
      <div className="h-screen snap-start">
        <Philosophy />
      </div>
      <div className="h-screen snap-start">
        <HumanDimension />
      </div>
      <div className="h-screen snap-start">
        <IntergenerationalResponsibility />
      </div>
      <div className="h-screen snap-start">
        <ImpactModel />
      </div>
      <div className="h-screen snap-start">
        <Positioning />
      </div>
      <div className="h-screen snap-start">
        <FinalStatement />
      </div>
    </main>
  );
}
