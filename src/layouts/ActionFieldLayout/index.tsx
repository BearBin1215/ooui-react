import { forwardRef, type ReactNode } from "react";
import clsx from "clsx";
import { FieldLayout, type FieldLayoutProps } from "../FieldLayout";

export interface ActionFieldLayoutProps extends FieldLayoutProps {
  /**
   * Button control beside the field (usually a Button or ButtonInput).
   *
   * 字段旁的按钮控件（通常为 Button 或 ButtonInput）。
   */
  button?: ReactNode;

  /**
   * Use span elements for both field wrappers. Defaults to false.
   *
   * 字段区和输入区是否使用 span 包装，默认 false。
   */
  fieldInline?: boolean;
}

/**
 * A field layout with an action button: built on FieldLayout with an extra button
 * slot beside the field control (the original is a FieldLayout subclass; here it is
 * composed over FieldLayout).
 *
 * 带操作按钮的字段布局，在 FieldLayout 基础上于字段区旁附加按钮，
 * 以组合方式复用 FieldLayout（原版为其子类）。
 *
 * @see https://ooui-react.pages.dev/components/action-field-layout/
 */
export const ActionFieldLayout = forwardRef<HTMLDivElement, ActionFieldLayoutProps>(
  (
    { align = "left", button, children, className, fieldInline = false, ...rest },
    ref,
  ) => {
    const InputWrapper = fieldInline ? "span" : "div";

    return (
      <FieldLayout
        {...rest}
        align={align}
        fieldInline={fieldInline}
        className={clsx(className, "oo-ui-actionFieldLayout")}
        ref={ref}
      >
        <InputWrapper className="oo-ui-actionFieldLayout-input">{children}</InputWrapper>
        <span className="oo-ui-actionFieldLayout-button">{button}</span>
      </FieldLayout>
    );
  },
);

ActionFieldLayout.displayName = "ActionFieldLayout";
