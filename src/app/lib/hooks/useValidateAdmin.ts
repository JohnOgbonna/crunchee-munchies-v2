import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { clearAdminSession, hasAdminSession } from '../auth/adminSession';

export function useValidateAdmin() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [validationFailed, setValidationFailed] = useState(false);
  const [validating, setValidating] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (!hasAdminSession()) {
      clearAdminSession();
      setValidationFailed(true);
      router.push('/admin');
    } else {
      setIsAdmin(true);
      setValidating(false);
    }
  }, [router]);

  return { isAdmin, validationFailed, validating };
}
