import React, { useState } from 'react';
import { Check, Pencil, Plus, Trash2, X } from 'lucide-react';
import {
  AudioController,
  ChildProfile,
  GradeId,
  GRADE_META,
  isVehicleGrade,
} from '../types';

interface ProfileSwitcherModalProps {
  open: boolean;
  profiles: ChildProfile[];
  activeProfileId: string;
  audio: AudioController;
  onClose: () => void;
  onSelectProfile: (profileId: string) => void;
  onCreateProfile: (data: {
    nickname: string;
    avatar: string;
    homeGrade: GradeId;
  }) => void;
  onUpdateProfile: (
    profileId: string,
    data: { nickname: string; avatar: string; homeGrade: GradeId }
  ) => void;
  onDeleteProfile: (profileId: string) => void;
}

const AVATAR_CHOICES = [
  '🚜',
  '🚒',
  '🏗️',
  '🚄',
  '⚔️',
  '🦸',
  '🐼',
  '🦊',
  '🐰',
  '🦖',
  '🌟',
  '🎨',
];

const ALL_GRADES: GradeId[] = ['k1', 'k3', 'g1', 'g2', 'g3', 'g4', 'g5', 'g6'];

export const ProfileSwitcherModal: React.FC<ProfileSwitcherModalProps> = ({
  open,
  profiles,
  activeProfileId,
  audio,
  onClose,
  onSelectProfile,
  onCreateProfile,
  onUpdateProfile,
  onDeleteProfile,
}) => {
  const [formMode, setFormMode] = useState<'list' | 'create' | 'edit'>('list');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [nickname, setNickname] = useState('');
  const [avatar, setAvatar] = useState('🚜');
  const [homeGrade, setHomeGrade] = useState<GradeId>('g1');
  const [errorMsg, setErrorMsg] = useState('');

  if (!open) return null;

  const openCreateForm = () => {
    audio.playSfx('tap');
    setFormMode('create');
    setEditingId(null);
    setNickname('');
    setAvatar('🚜');
    setHomeGrade('g2');
    setErrorMsg('');
  };

  const openEditForm = (p: ChildProfile) => {
    audio.playSfx('tap');
    setFormMode('edit');
    setEditingId(p.id);
    setNickname(p.nickname);
    setAvatar(p.avatar);
    setHomeGrade(p.homeGrade);
    setErrorMsg('');
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nickname.trim();
    if (!trimmed) {
      setErrorMsg('请输入宝贝的昵称哦～');
      return;
    }
    audio.playSfx('success');
    if (formMode === 'create') {
      onCreateProfile({ nickname: trimmed, avatar, homeGrade });
      setFormMode('list');
      onClose();
    } else if (formMode === 'edit' && editingId) {
      onUpdateProfile(editingId, { nickname: trimmed, avatar, homeGrade });
      setFormMode('list');
    }
  };

  return (
    <div
      id="profile-switcher-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
      className="shell-overlay"
    >
      <div className="shell-sheet">
        <div className="sheet-header">
          <div>
            <h2 id="profile-modal-title" className="sheet-title">
              👨‍👩‍👧‍👦 多娃独立成长档案
            </h2>
            <p className="sheet-subtitle">
              每个孩子星星、解锁进度与错题队列 100% 独立保存
            </p>
          </div>
          <button
            type="button"
            id="btn-close-profile-modal"
            className="sheet-close-btn"
            onClick={() => {
              audio.playSfx('tap');
              setFormMode('list');
              onClose();
            }}
            aria-label="关闭档案弹窗"
          >
            <X size={20} />
          </button>
        </div>

        {formMode === 'list' ? (
          <div className="sheet-body">
            <div className="profile-cards-list">
              {profiles.map((p) => {
                const isActive = p.id === activeProfileId;
                const pendingCount = p.reviewQueue.filter((r) => !r.mastered).length;
                return (
                  <div
                    key={p.id}
                    className={`profile-item-card ${isActive ? 'is-active' : ''}`}
                  >
                    <button
                      type="button"
                      id={`btn-switch-profile-${p.id}`}
                      className="profile-item-main-btn"
                      onClick={() => {
                        audio.playSfx('tap');
                        onSelectProfile(p.id);
                        onClose();
                      }}
                    >
                      <span className="profile-item-avatar" aria-hidden="true">
                        {p.avatar}
                      </span>
                      <span className="profile-item-info">
                        <span className="profile-item-title-row">
                          <strong>{p.nickname}</strong>
                          <span className="profile-grade-tag">
                            {GRADE_META[p.activeGrade].label}
                          </span>
                          {isActive && (
                            <span className="profile-current-pill">当前使用</span>
                          )}
                        </span>
                        <span className="profile-item-stats">
                          ⭐ {p.stars} 星 ·{' '}
                          {isVehicleGrade(p.activeGrade)
                            ? `🚜 ${p.unlockedVehicles.length}辆工程车`
                            : `🏮 ${p.unlockedCities.length}座江苏城`}{' '}
                          · 待重练 {pendingCount} 题
                        </span>
                      </span>
                    </button>

                    <div className="profile-item-actions">
                      <button
                        type="button"
                        id={`btn-edit-profile-${p.id}`}
                        className="profile-action-icon-btn"
                        onClick={() => openEditForm(p)}
                        aria-label={`编辑${p.nickname}的档案`}
                        title="编辑档案"
                      >
                        <Pencil size={16} />
                      </button>
                      {profiles.length > 1 && (
                        <button
                          type="button"
                          id={`btn-delete-profile-${p.id}`}
                          className="profile-action-icon-btn is-danger"
                          onClick={() => {
                            audio.playSfx('tap');
                            onDeleteProfile(p.id);
                          }}
                          aria-label={`删除${p.nickname}的档案`}
                          title="删除档案"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              id="btn-open-create-profile"
              className="shell-btn shell-btn-primary full-width-btn"
              onClick={openCreateForm}
            >
              <Plus size={18} />
              <span>新建孩子专属档案（二胎/三胎独立进度）</span>
            </button>
          </div>
        ) : (
          <form className="sheet-body profile-form" onSubmit={handleSaveForm}>
            <div className="form-field">
              <label htmlFor="input-child-nickname" className="form-label">
                1. 孩子昵称
              </label>
              <input
                id="input-child-nickname"
                type="text"
                className="form-text-input"
                placeholder="例如：航航、朵朵、小宇"
                maxLength={12}
                value={nickname}
                onChange={(e) => {
                  setNickname(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
              />
              {errorMsg && <p className="form-error-msg">{errorMsg}</p>}
            </div>

            <div className="form-field">
              <span className="form-label">2. 选择喜欢的头像</span>
              <div className="avatar-picker-grid">
                {AVATAR_CHOICES.map((em) => (
                  <button
                    key={em}
                    type="button"
                    className={`avatar-choice-btn ${avatar === em ? 'is-selected' : ''}`}
                    onClick={() => {
                      audio.playSfx('tap');
                      setAvatar(em);
                    }}
                  >
                    {em}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-field">
              <span className="form-label">3. 选择所在年级（自动匹配分龄主题）</span>
              <div className="grade-form-grid">
                {ALL_GRADES.map((gId) => {
                  const selected = homeGrade === gId;
                  return (
                    <button
                      key={gId}
                      type="button"
                      id={`btn-form-grade-${gId}`}
                      className={`grade-form-btn ${selected ? 'is-selected' : ''}`}
                      onClick={() => {
                        audio.playSfx('tap');
                        setHomeGrade(gId);
                      }}
                    >
                      <span>
                        {isVehicleGrade(gId) ? '🚜' : '⚔️'} {GRADE_META[gId].shortLabel}
                      </span>
                      <small>{GRADE_META[gId].ageLabel}</small>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="form-actions-row">
              <button
                type="button"
                id="btn-cancel-profile-form"
                className="shell-btn shell-btn-secondary"
                onClick={() => {
                  audio.playSfx('tap');
                  setFormMode('list');
                }}
              >
                返回列表
              </button>
              <button
                type="submit"
                id="btn-submit-profile-form"
                className="shell-btn shell-btn-primary"
              >
                <Check size={18} />
                <span>{formMode === 'create' ? '创建并切换档案' : '保存修改'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
