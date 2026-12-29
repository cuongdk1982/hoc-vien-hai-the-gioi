import React from 'react';
import { BookOpen, X } from 'lucide-react';
import { AgeTrack, SubjectId, WorldTheme } from '../types';
import { SUBJECT_META } from '../data/defaultState';
import { THEORY_BY_TRACK } from '../data/theoryAndIdiomsData';

interface TheoryModalProps {
  ageTrack: AgeTrack;
  theme: WorldTheme;
  subject: SubjectId;
  onClose: () => void;
}

export const TheoryModal: React.FC<TheoryModalProps> = ({
  ageTrack,
  theme,
  subject,
  onClose,
}) => {
  const cards = THEORY_BY_TRACK[ageTrack]?.[subject] || [];
  const meta = SUBJECT_META[subject];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className={`hub-modal ${theme === 'space' ? 'theme-space' : 'theme-princess'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="hub-header">
          <div>
            <h3>
              📘 Ôn Nhanh Lý Thuyết (1 Phút) — {meta.emoji} {meta.name}
            </h3>
            <small>
              {ageTrack === 'age6' ? 'Tóm tắt trọng tâm 5 tuổi • Tiền tiểu học' : 'Tóm tắt trọng tâm Lớp 3'}
            </small>
          </div>
          <button className="btn-icon-circle" onClick={onClose} aria-label="Đóng">
            <X size={18} />
          </button>
        </div>

        <div className="hub-body">
          <div className="hub-stack">
            {cards.map((card, i) => (
              <div key={i} className="theory-card-item">
                <h4>
                  <span>{card.emoji}</span> {card.title}
                </h4>
                <ul>
                  {card.bullets.map((b, bi) => (
                    <li key={bi}>{b}</li>
                  ))}
                </ul>
                <div className="theory-example-pill">
                  <BookOpen size={15} /> {card.example}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
