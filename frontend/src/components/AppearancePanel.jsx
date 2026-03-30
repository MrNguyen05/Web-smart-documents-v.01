import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  closeAppearancePanel,
  resetAppearance,
  setButtonSize,
  setFontSize,
  setRadius,
  setTheme,
} from '../store/slices/uiSlice';
import './AppearancePanel.css';

const themeOptions = [
  { value: 'light', label: 'Sáng', description: 'Nền sáng, trung tính, dễ đọc.' },
  { value: 'warm', label: 'Ấm', description: 'Tông kem và cam nhẹ.' },
  { value: 'night', label: 'Đêm', description: 'Nền tối xanh xám dịu mắt.' },
];

const fontSizeOptions = [
  { value: 'sm', label: 'Nhỏ' },
  { value: 'md', label: 'Vừa' },
  { value: 'lg', label: 'Lớn' },
];

const buttonSizeOptions = [
  { value: 'sm', label: 'Gọn' },
  { value: 'md', label: 'Chuẩn' },
  { value: 'lg', label: 'Rộng' },
];

const radiusOptions = [
  { value: 'compact', label: 'Góc gọn' },
  { value: 'soft', label: 'Bo mềm' },
  { value: 'rounded', label: 'Bo nhiều' },
];

function OptionGroup({ title, description, options, value, onChange }) {
  return (
    <section className="appearance-group">
      <div className="appearance-group__header">
        <h3 className="appearance-group__title">{title}</h3>
        {description ? <p className="appearance-group__description">{description}</p> : null}
      </div>

      <div className="appearance-options">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            className={`appearance-option ${value === option.value ? 'is-active' : ''}`}
            onClick={() => onChange(option.value)}
          >
            <span className="appearance-option__label">{option.label}</span>
            {option.description ? (
              <span className="appearance-option__description">{option.description}</span>
            ) : null}
          </button>
        ))}
      </div>
    </section>
  );
}

export default function AppearancePanel() {
  const dispatch = useDispatch();
  const { isAppearanceOpen, theme, fontSize, buttonSize, radius } = useSelector(
    (state) => state.ui,
  );

  useEffect(() => {
    if (!isAppearanceOpen) return undefined;

    document.body.classList.add('modal-active');

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        dispatch(closeAppearancePanel());
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => {
      document.body.classList.remove('modal-active');
      window.removeEventListener('keydown', handleEscape);
    };
  }, [dispatch, isAppearanceOpen]);

  if (!isAppearanceOpen) return null;

  return (
    <div
      className="appearance-overlay"
      onClick={() => dispatch(closeAppearancePanel())}
      role="presentation"
    >
      <aside
        className="appearance-panel"
        onClick={(event) => event.stopPropagation()}
        aria-label="Tùy chỉnh giao diện"
      >
        <div className="appearance-panel__header">
          <div>
            <p className="appearance-panel__eyebrow">Tùy chỉnh giao diện</p>
            <h2 className="appearance-panel__title">Cá nhân hóa cách hiển thị</h2>
            <p className="appearance-panel__description">
              Thay đổi giao diện được lưu lại và áp dụng ngay cho toàn bộ ứng dụng.
            </p>
          </div>

          <button
            type="button"
            className="appearance-close adaptive-icon-button"
            onClick={() => dispatch(closeAppearancePanel())}
          >
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="appearance-preview">
          <div className="appearance-preview__card">
            <p className="appearance-preview__label">Xem trước</p>
            <h3 className="appearance-preview__title">Kho tài liệu của bạn</h3>
            <p className="appearance-preview__text">
              Mẫu preview này giúp bạn nhìn nhanh màu nền, cỡ chữ và bo góc hiện tại.
            </p>
            <div className="appearance-preview__actions">
              <button type="button" className="appearance-preview__primary adaptive-button">
                Áp dụng
              </button>
              <button type="button" className="appearance-preview__secondary adaptive-button">
                Thử giao diện
              </button>
            </div>
          </div>
        </div>

        <div className="appearance-panel__content">
          <OptionGroup
            title="Chủ đề"
            description="Chọn tông màu tổng thể cho giao diện."
            options={themeOptions}
            value={theme}
            onChange={(nextValue) => dispatch(setTheme(nextValue))}
          />

          <OptionGroup
            title="Cỡ chữ"
            description="Điều chỉnh kích thước hiển thị chung."
            options={fontSizeOptions}
            value={fontSize}
            onChange={(nextValue) => dispatch(setFontSize(nextValue))}
          />

          <OptionGroup
            title="Cỡ nút"
            description="Làm các nút gọn hơn hoặc thoáng hơn."
            options={buttonSizeOptions}
            value={buttonSize}
            onChange={(nextValue) => dispatch(setButtonSize(nextValue))}
          />

          <OptionGroup
            title="Độ bo góc"
            description="Chỉnh phong cách vuông gọn hay bo mềm."
            options={radiusOptions}
            value={radius}
            onChange={(nextValue) => dispatch(setRadius(nextValue))}
          />
        </div>

        <div className="appearance-panel__footer">
          <button
            type="button"
            className="appearance-footer__secondary adaptive-button"
            onClick={() => dispatch(resetAppearance())}
          >
            Đặt lại mặc định
          </button>
          <button
            type="button"
            className="appearance-footer__primary adaptive-button"
            onClick={() => dispatch(closeAppearancePanel())}
          >
            Hoàn tất
          </button>
        </div>
      </aside>
    </div>
  );
}
