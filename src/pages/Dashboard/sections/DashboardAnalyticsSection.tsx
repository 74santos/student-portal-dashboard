import AnalyticsChart from "../../../components/dashboard/AnalyticsChart";
import { useDashboard } from "../hooks/useDashboard";

export function DashboardAnalyticsSection() {
  const {
    analytics,
  } = useDashboard();

  return (
    <section className="analytics-zone">
      <AnalyticsChart
        data={analytics.weeklyStudy}
      />
    </section>
  );
}







