import { NextResponse } from 'next/server';

export async function GET() {
  const visitorsData = [
    { name: 'Mon', visitors: 4000 },
    { name: 'Tue', visitors: 3000 },
    { name: 'Wed', visitors: 2000 },
    { name: 'Thu', visitors: 2780 },
    { name: 'Fri', visitors: 1890 },
    { name: 'Sat', visitors: 2390 },
    { name: 'Sun', visitors: 3490 },
  ];

  const sourceData = [
    { name: 'Direct', value: 400 },
    { name: 'Social', value: 300 },
    { name: 'Search', value: 300 },
    { name: 'Referral', value: 200 },
  ];

  const metrics = {
    totalVisitors: 24593,
    bounceRate: 42.3,
    activeSessions: 1432,
    visitorChange: '+12.5%',
    bounceRateChange: '-2.1%',
    activeSessionsChange: '-4.3%'
  };

  return NextResponse.json({
    metrics,
    visitorsData,
    sourceData
  });
}
