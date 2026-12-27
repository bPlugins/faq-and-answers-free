import { Button, Dashicon, Popover, ToolbarItem, Tooltip } from "@wordpress/components";
import { useState } from "@wordpress/element";
import { __ } from "@wordpress/i18n";
import "./style.scss";

// ToolbarItem makes a control part of the block toolbar (arrow keys, focus);
// it adds no markup, so the button inside looks as it did.
const ThemeButton = ({ theme, isActive, isTooltip, onSelect }) => (
  <ToolbarItem>
    {(toolbarProps) => (
      <Tooltip text={isTooltip ? theme?.tooltip : null}>
        <Button
          {...toolbarProps}
          className={`afaq-theme-picker-btn ${isActive ? "afaq-is-active" : ""}`}
          onClick={() => onSelect(theme?.value)}
        >
          <span>{theme?.label}</span>
        </Button>
      </Tooltip>
    )}
  </ToolbarItem>
);

const ThemeSwitcher = ({
  themes = [],
  isTooltip = false,
  visibleCount = 5,
  value = "default",
  buttonLabel = __("More Themes", "faq-and-answers"),
  onChange = () => {},
}) => {
  const [open, setOpen] = useState(false);
  const visibleThemes = themes?.slice(0, visibleCount);
  const existingThemes = themes?.slice(visibleCount);


  const handleSelect = (themeValue) => {
    onChange(themeValue);
  };

  return (
    <div className="afaq-theme-picker" style={{ display: "flex" }}>
      {visibleThemes?.length > 0 &&
        visibleThemes?.map((theme) => (
          <ThemeButton
            key={theme?.value}
            theme={theme}
            isActive={value === theme?.value}
            isTooltip={isTooltip}
            onSelect={handleSelect}
          />
        ))}

      {existingThemes?.length > 0 && (
        <>
          <ToolbarItem>
            {(toolbarProps) => (
              <Button
                {...toolbarProps}
                icon={<Dashicon icon="admin-appearance" />}
                variant="secondary"
                className="afaq-theme-trigger"
                aria-expanded={open}
                onClick={() => setOpen((prev) => !prev)}
                style={{ marginLeft: "1em" }}
              >
                {buttonLabel}
              </Button>
            )}
          </ToolbarItem>

          {open && (
            <Popover
              position="bottom left"
              className="afaq-theme-picker-popover"
              onClose={() => setOpen(false)}
              onFocusOutside={() => setOpen(false)}
              focusOnMount={false}
            >
              <div className="afaq-theme-picker-popover-grid">
                {existingThemes?.map((theme) => {
                  const isActive = value === theme?.value;

                  return (
                    <div
                      key={theme?.value}
                      className={`afaq-theme-card ${isActive ? "afaq-is-active" : ""}`}
                      onClick={() => {
                        handleSelect(theme?.value);
                        setOpen(false);
                      }}
                    >
                      <div className="afaq-theme-preview">
                        <span className="afaq-preview-bar" />
                        <span className="afaq-preview-bar afaq-is-small" />
                      </div>

                      <span className="afaq-theme-name">
                        {theme?.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </Popover>
          )}
        </>
      )}
    </div>
  );
};

export default ThemeSwitcher;
