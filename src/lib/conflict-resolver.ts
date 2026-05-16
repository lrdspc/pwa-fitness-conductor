export const resolveConflict = (local: any, remote: any) => {
  // Simples estratégia: data mais recente ganha
  return new Date(local.timestamp) > new Date(remote.timestamp) ? local : remote;
};
