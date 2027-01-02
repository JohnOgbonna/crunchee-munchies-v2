// /components/admin/SignOutButton.tsx
'use client';

import { useRouter } from 'next/navigation';
import { clearAdminSession } from '@/app/lib/auth/adminSession';

export default function SignOutButton() {
  const router = useRouter();
  return (
    <button
      onClick={() => {
        clearAdminSession();
        router.push('/admin');
      }}
      className="mt-4 text-sm text-red-600 dark:text-danger underline"
    >
      Sign Out
    </button>
  );
}
