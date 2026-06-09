'use client';

import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  Users, 
  Activity, 
  TrendingUp, 
  TrendingDown, 
  LayoutDashboard, 
  PieChart, 
  Settings,
  Bell,
  Loader2
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import styles from './page.module.css';

export default function Dashboard() {
  const [mounted, setMounted] = useState(false);
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setMounted(true);
    
    // Fetch data from our Next.js API route
    fetch('/api/analytics')
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
        setLoading(false);
      });
  }, []);

  if (!mounted) return null;

  if (loading) {
    return (
      <div className={styles.container} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Loader2 className="animate-spin" size={48} color="var(--accent-color)" />
      </div>
    );
  }

  const { metrics, visitorsData, sourceData } = data || {};

  return (
    <div className={styles.container}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>
            <Activity size={28} />
          </div>
          AnalyticsPro
        </div>
        
        <nav className={styles.nav}>
          <div className={`${styles.navItem} ${styles.active}`}>
            <LayoutDashboard size={20} />
            Dashboard
          </div>
          <div className={styles.navItem}>
            <Users size={20} />
            Audience
          </div>
          <div className={styles.navItem}>
            <BarChart3 size={20} />
            Performance
          </div>
          <div className={styles.navItem}>
            <PieChart size={20} />
            Sources
          </div>
          <div className={styles.navItem}>
            <Settings size={20} />
            Settings
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className={styles.mainContent}>
        <header className={`${styles.header} fade-in`}>
          <div>
            <h1 className={styles.title}>Overview</h1>
            <p className={styles.subtitle}>Welcome back! Here&apos;s what&apos;s happening today.</p>
          </div>
          <div className={styles.profile}>
            <div className="glass-panel" style={{ padding: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              <Bell size={20} color="var(--text-secondary)" />
            </div>
            <div className={styles.avatar}></div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className={styles.statsGrid}>
          <div className={`glass-panel fade-in ${styles.statCard}`} style={{ animationDelay: '0.1s' }}>
            <div className={styles.statHeader}>
              <span>Total Visitors</span>
              <div className={styles.statIcon}><Users size={20} /></div>
            </div>
            <div className={styles.statValue}>
              {metrics?.totalVisitors.toLocaleString()}
            </div>
            <div className={`${styles.statChange} ${metrics?.visitorChange.startsWith('+') ? styles.positive : styles.negative}`}>
              {metrics?.visitorChange.startsWith('+') ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
              <span>{metrics?.visitorChange} from last month</span>
            </div>
          </div>

          <div className={`glass-panel fade-in ${styles.statCard}`} style={{ animationDelay: '0.2s' }}>
            <div className={styles.statHeader}>
              <span>Bounce Rate</span>
              <div className={styles.statIcon}><Activity size={20} /></div>
            </div>
            <div className={styles.statValue}>{metrics?.bounceRate}%</div>
            <div className={`${styles.statChange} ${metrics?.bounceRateChange.startsWith('-') ? styles.positive : styles.negative}`}>
              {metrics?.bounceRateChange.startsWith('-') ? <TrendingDown size={16} /> : <TrendingUp size={16} />}
              <span>{metrics?.bounceRateChange} from last month</span>
            </div>
          </div>

          <div className={`glass-panel fade-in ${styles.statCard}`} style={{ animationDelay: '0.3s' }}>
            <div className={styles.statHeader}>
              <span>Active Sessions</span>
              <div className={styles.statIcon}><BarChart3 size={20} /></div>
            </div>
            <div className={styles.statValue}>{metrics?.activeSessions.toLocaleString()}</div>
            <div className={`${styles.statChange} ${metrics?.activeSessionsChange.startsWith('+') ? styles.positive : styles.negative}`}>
              {metrics?.activeSessionsChange.startsWith('+') ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
              <span>{metrics?.activeSessionsChange} from yesterday</span>
            </div>
          </div>
        </div>

        {/* Charts Grid */}
        <div className={styles.chartsGrid}>
          <div className={`glass-panel fade-in ${styles.chartCard}`} style={{ animationDelay: '0.4s' }}>
            <h2 className={styles.chartTitle}>Traffic Overview</h2>
            <div className={styles.chartContainer}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={visitorsData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--accent-color)" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="var(--accent-color)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value / 1000}k`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)', borderRadius: '8px' }}
                    itemStyle={{ color: 'var(--text-primary)' }}
                  />
                  <Area type="monotone" dataKey="visitors" stroke="var(--accent-color)" fillOpacity={1} fill="url(#colorVisitors)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className={`glass-panel fade-in ${styles.chartCard}`} style={{ animationDelay: '0.5s' }}>
            <h2 className={styles.chartTitle}>Traffic Sources</h2>
            <div className={styles.chartContainer}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sourceData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    cursor={{fill: 'var(--bg-card)'}}
                    contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)', borderRadius: '8px' }}
                  />
                  <Bar dataKey="value" fill="var(--accent-color)" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
