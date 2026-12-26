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
          className={`bpl_theme_picker-btn ${isActive ? "active" : ""}`}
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
    <div className="bpl_theme_picker" style={{ display: "flex" }}>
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
                className="theme-trigger"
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
              className="bpl_theme_picker_popover"
              onClose={() => setOpen(false)}
              onFocusOutside={() => setOpen(false)}
              focusOnMount={false}
            >
              <div className="bpl_theme_picker_popover-grid">
                {existingThemes?.map((theme) => {
                  const isActive = value === theme?.value;

                  return (
                    <div
                      key={theme?.value}
                      className={`theme-card ${isActive ? "active" : ""}`}
                      onClick={() => {
                        handleSelect(theme?.value);
                        setOpen(false);
                      }}
                    >
                      <div className="theme-preview">
                        <span className="preview-bar" />
                        <span className="preview-bar small" />
                      </div>

                      <span className="theme-name">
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
