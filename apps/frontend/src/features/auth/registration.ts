import { serverApi } from '@/lib/api/serverApi';

export const getIsRegistrationOpen = async (): Promise<boolean> => {
  try {
    const { isOpen } = await serverApi.fetchRegistrationStatus();
    return isOpen;
  } catch {
    return false;
  }
};
