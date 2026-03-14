import { describe, it, expect, beforeEach } from 'vitest';
import { useAppStore } from '../lib/store';
import { mockUsers } from '../mocks/users';

describe('useAppStore', () => {
  beforeEach(() => {
    useAppStore.getState().resetRole();
  });

  it('initially has no role selected', () => {
    expect(useAppStore.getState().currentRole).toBeNull();
    expect(useAppStore.getState().userProfile).toBeNull();
  });

  it('sets role correctly for preschooler', () => {
    useAppStore.getState().setRole('preschooler');
    expect(useAppStore.getState().currentRole).toBe('preschooler');
    expect(useAppStore.getState().userProfile).toEqual(mockUsers['preschooler']);
  });

  it('sets role correctly for senior', () => {
    useAppStore.getState().setRole('senior');
    expect(useAppStore.getState().currentRole).toBe('senior');
    expect(useAppStore.getState().userProfile).toEqual(mockUsers['senior']);
  });
});
