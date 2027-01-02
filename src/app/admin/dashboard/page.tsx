'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { adminNavSections } from '@/app/data/structures';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { clearAdminSession, hasAdminSession } from '@/app/lib/auth/adminSession';

export default function AdminDashboard() {
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (hasAdminSession()) {
      setIsLoading(false); // allow dashboard to render
    } else {
      clearAdminSession();
      router.push('/admin'); // redirect to login
    }
  }, [router]);

  const signOut = () => {
    clearAdminSession();
    router.push('/admin');
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-[#fff9f2] dark:bg-sand p-4 text-ink rounded-lg">
      <h1 className="text-3xl sm:text-2xl font-bold mb-6 text-ink">Welcome to the Admin Dashboard</h1>

      <div className="flex flex-col gap-4 justify-start md:items-center pt-[3rem]">
        {Object.entries(adminNavSections).map(([key, label], index) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
            className="w-full min-w-[250px] max-w-[400px] md:max-w-[500px]"
          >
            <Link href={key === 'signOut' ? '/admin' : `/admin/${key}`}>
              <div className="bg-white dark:bg-peach hover:bg-orange-100 dark:hover:bg-honey transition-all border border-orange-300 dark:border-ink/20 p-6 rounded-2xl shadow-md hover:shadow-lg flex items-center justify-between"
                key={key}
                onClick={() => {
                  if (key === 'signOut') {
                    signOut();
                  }
                }}
              >
                <div>
                  <h2 className="text-lg font-semibold text-copy">{label}</h2>
                  {key !== 'signOut' ? <p className="text-sm text-slate-500 dark:text-copy mt-1">Manage {label.toLowerCase()}</p> : <p className="text-sm text-slate-500 dark:text-copy mt-1">Sign Out</p>}
                </div>
                <ArrowRight className="text-orange-600 dark:text-toast" />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
