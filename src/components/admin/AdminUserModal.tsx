'use client';

import { useState, type FormEvent } from 'react';
import { Save, X } from 'lucide-react';
import type { AdminRole, AdminUserStatus, PublicAdminUser } from '@/lib/admin-users';
import styles from './AdminDashboard.module.css';

export type UserModalState =
  | { mode: 'create' }
  | { mode: 'edit'; user: PublicAdminUser }
  | null;

export function AdminUserModal({
  modal,
  isSaving,
  onClose,
  onSave,
}: {
  modal: UserModalState;
  isSaving: boolean;
  onClose: () => void;
  onSave: (payload: {
    mode: 'create' | 'edit';
    userId?: string;
    data: {
      username?: string;
      fullName: string;
      email: string;
      role: AdminRole;
      status: AdminUserStatus;
      password?: string;
    };
  }) => Promise<void>;
}) {
  if (!modal) return null;

  return (
    <div
      className={styles.modalBackdrop}
      role="dialog"
      aria-modal="true"
      data-lenis-prevent
      onClick={onClose}
    >
      <div
        className={styles.modal}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
      >
        <AdminUserForm
          key={modal.mode === 'edit' ? modal.user.id : 'create-user'}
          modal={modal}
          isSaving={isSaving}
          onClose={onClose}
          onSave={onSave}
        />
      </div>
    </div>
  );
}

function AdminUserForm({
  modal,
  isSaving,
  onClose,
  onSave,
}: {
  modal: Exclude<UserModalState, null>;
  isSaving: boolean;
  onClose: () => void;
  onSave: (payload: {
    mode: 'create' | 'edit';
    userId?: string;
    data: {
      username?: string;
      fullName: string;
      email: string;
      role: AdminRole;
      status: AdminUserStatus;
      password?: string;
    };
  }) => Promise<void>;
}) {
  const initialUser = modal.mode === 'edit' ? modal.user : null;

  const [username, setUsername] = useState(initialUser?.username ?? '');
  const [fullName, setFullName] = useState(initialUser?.fullName ?? '');
  const [email, setEmail] = useState(initialUser?.email ?? '');
  const [role, setRole] = useState<AdminRole>(initialUser?.role ?? 'front_desk');
  const [status, setStatus] = useState<AdminUserStatus>(initialUser?.status ?? 'active');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void onSave({
      mode: modal.mode,
      userId: initialUser?.id,
      data: {
        username: modal.mode === 'create' ? username : undefined,
        fullName,
        email,
        role,
        status,
        password: password.trim() ? password : undefined,
      },
    });
  };

  return (
    <form onSubmit={handleSubmit} className={styles.loginForm}>
      <div className={styles.modalHeader}>
        <div>
          <h2 className={styles.cardTitle}>
            {modal.mode === 'create'
              ? 'Add Admin User'
              : `Edit ${initialUser?.username}`}
          </h2>
          <p className={styles.cardDesc}>
            {modal.mode === 'create'
              ? 'Create a new staff account with Admin ID & Password access'
              : 'Update user role, status, or reset password'}
          </p>
        </div>
        <button
          type="button"
          className={styles.btn}
          onClick={onClose}
          aria-label="Close user modal"
        >
          <X size={16} />
        </button>
      </div>

      {modal.mode === 'create' ? (
        <div className={styles.fieldGroup}>
          <label className={styles.fieldLabel}>Admin ID (Username)</label>
          <input
            className={styles.input}
            placeholder="e.g. frontdesk_bg"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
      ) : null}

      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Full Name</label>
        <input
          className={styles.input}
          placeholder="e.g. Priya Sharma"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />
      </div>

      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>Email</label>
        <input
          type="email"
          className={styles.input}
          placeholder="staff@sambodhiretreat.org"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div className={styles.twoCol}>
        <div className={styles.fieldGroup}>
          <label className={styles.fieldLabel}>Role</label>
          <select
            className={styles.select}
            value={role}
            onChange={(e) => setRole(e.target.value as AdminRole)}
          >
            <option value="super_admin">Super Admin</option>
            <option value="manager">Manager</option>
            <option value="front_desk">Front Desk</option>
            <option value="editor">Content Editor</option>
          </select>
        </div>

        <div className={styles.fieldGroup}>
          <label className={styles.fieldLabel}>Status</label>
          <select
            className={styles.select}
            value={status}
            onChange={(e) => setStatus(e.target.value as AdminUserStatus)}
          >
            <option value="active">Active</option>
            <option value="disabled">Disabled</option>
          </select>
        </div>
      </div>

      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>
          {modal.mode === 'create'
            ? 'Password (min 6 characters)'
            : 'New Password (leave blank to keep current)'}
        </label>
        <input
          type="password"
          className={styles.input}
          placeholder={modal.mode === 'create' ? 'Enter password' : '••••••••'}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required={modal.mode === 'create'}
          minLength={modal.mode === 'create' || password.length > 0 ? 6 : undefined}
        />
      </div>

      <div className={styles.toolbar} style={{ marginBottom: 0 }}>
        <button type="button" className={styles.btn} onClick={onClose}>
          Cancel
        </button>
        <button
          type="submit"
          className={`${styles.btn} ${styles.btnPrimary}`}
          disabled={isSaving}
        >
          <Save size={15} />
          <span>{isSaving ? 'Saving…' : 'Save User'}</span>
        </button>
      </div>
    </form>
  );
}
