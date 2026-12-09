import { Part, ProgressBar, Row, Stack, Text } from '@toast/view';
import FeatureLead from '@toast/views/postlab.foundation.feature_lead';
import RecordLedger from '@toast/views/postlab.foundation.record_ledger';

type Check = { title: string; detail?: string; status?: string; tone?: string };
type Data = {
  lead?: { label: string; detail?: string };
  eyebrow?: string;
  title: string;
  summary?: string;
  done: number;
  total: number;
  checksTitle?: string;
  checks: Check[];
};

// The step waiting on the person leads as a band; under it the headline, one bar, then every step.
export default function StatusPage({ data }: { data: Data }) {
  return (
    <Stack gap="region">
      {data.lead && (
        <Row gap="cluster" align="firstLine" line="title">
          <Part contract="icon" name="bell" tone="warning" />
          <Stack gap="tight">
            <Text role="title">{data.lead.label}</Text>
            {data.lead.detail && <Text role="caption">{data.lead.detail}</Text>}
          </Stack>
        </Row>
      )}
      <Stack gap="group">
        <FeatureLead data={{ eyebrow: data.eyebrow, title: data.title, description: data.summary }} />
        <ProgressBar value={data.done} max={data.total} />
      </Stack>
      <RecordLedger
        data={{ title: data.checksTitle, items: data.checks.map((c) => ({ title: c.title, description: c.detail, status: c.status, tone: c.tone })) }}
        details="none"
      />
    </Stack>
  );
}
