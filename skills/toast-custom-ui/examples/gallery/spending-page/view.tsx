import { Disclosure, Stack, Text } from '@toast/view';
import FeatureLead from '@toast/views/postlab.foundation.feature_lead';
import RecordLedger from '@toast/views/postlab.foundation.record_ledger';
import Rows from '@toast/views/postlab.foundation.rows';

type Purchase = { title: string; image?: string; meta?: string; value?: string };
type Data = {
  eyebrow?: string;
  title: string;
  summary?: string;
  latestTitle?: string;
  latest: Purchase[];
  moreTitle?: string;
  more?: Purchase[];
};

// The finding leads; the purchases follow with the shop's photos; the older ones fold under one word.
export default function SpendingPage({ data }: { data: Data }) {
  const more = data.more ?? [];
  return (
    <Stack gap="region">
      <FeatureLead data={{ eyebrow: data.eyebrow, title: data.title, description: data.summary }} />
      <Stack gap="group">
        <RecordLedger data={{ title: data.latestTitle, items: data.latest }} details="none" />
        {more.length > 0 && (
          <Disclosure label={<Text role="label">{data.moreTitle}</Text>} ariaLabel={data.moreTitle ?? ''}>
            <Rows data={{ rows: more.map((p) => ({ title: p.title, image: p.image, meta: p.meta, trailing: p.value })) }} />
          </Disclosure>
        )}
      </Stack>
    </Stack>
  );
}
