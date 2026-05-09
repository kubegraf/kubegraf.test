import StatusRail from "./components/StatusRail";
import IncidentRoom from "./components/IncidentRoom";
import LiveBar from "./components/LiveBar";
import IncidentTimeline from "./components/IncidentTimeline";
import SafeFixDeck from "./components/SafeFixDeck";
import TopologyHealing from "./components/TopologyHealing";
import TrustZone from "./components/TrustZone";
import PlanMatrix from "./components/PlanMatrix";
import GetKeysCTA from "./components/GetKeysCTA";
import OpsFooter from "./components/OpsFooter";

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <StatusRail />
      <main>
        <IncidentRoom />
        <LiveBar />
        <IncidentTimeline />
        <SafeFixDeck />
        <TopologyHealing />
        <TrustZone />
        <PlanMatrix />
        <GetKeysCTA />
      </main>
      <OpsFooter />
    </div>
  );
}
