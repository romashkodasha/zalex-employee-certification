import { useMutation, useQueryClient } from '@tanstack/react-query';

import { createCertificate } from '../../../api/certificates';

export function useCreateCertificate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCertificate,

    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['certificates'],
      });
    },
  });
}