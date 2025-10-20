import { createEntityComponent } from "@coltorapps/builder-react";
import { ratingFieldEntity } from "../../entities/rating-field";
import { Icon } from "@iconify/react";
import z, { ZodError } from "zod";

export const RatingFieldEntity = createEntityComponent(
  ratingFieldEntity,
  (props) => {
    const id = `${props.entity.id}-rating-field`;

    const gridSpan = props.entity.attributes.gridSpan || 1;
    const alignment = props.entity.attributes.alignment || "left";
    const tabIndex = props.entity.attributes.tabIndex;
    const ariaRole = props.entity.attributes.ariaRole;

    // Calculate grid span class
    const spanClass = `col-span-${gridSpan}`;

    // Alignment classes
    const alignmentClass =
      {
        left: "items-start",
        center: "items-center",
        right: "items-end",
      }[alignment] || "items-start";

    const handleRatingChange = (value: number) => {
      props.setValue(value);
    };

    return (
      <div className={`${spanClass} space-y-1 flex flex-col ${alignmentClass}`}>
        <label htmlFor={id} className="text-sm font-medium text-gray-700">
          {props.entity.attributes.label}
          {props.entity.attributes.required?.enabled && (
            <span className="text-red-500 ml-1">*</span>
          )}
        </label>
        <div
          className={`flex items-center gap-2 ${
            props.entity.attributes.disabled
              ? "opacity-50 pointer-events-none"
              : ""
          }`}
          tabIndex={tabIndex}
          role={ariaRole}
        >
          {[1, 2, 3, 4, 5].map((star) => (
            <Icon
              key={star}
              icon="mdi:star"
              className={`${
                props.entity.attributes.size === "small"
                  ? "text-lg"
                  : props.entity.attributes.size === "large"
                  ? "text-3xl"
                  : "text-2xl"
              } cursor-pointer transition-colors ${
                star <= ((props.entity.value as any) || 0)
                  ? "text-yellow-400"
                  : "text-gray-300 hover:text-yellow-300"
              } ${
                props.entity.attributes.disabled ? "cursor-not-allowed" : ""
              }`}
              onClick={() =>
                !props.entity.attributes.disabled && handleRatingChange(star)
              }
            />
          ))}
        </div>
        {props.entity.error instanceof ZodError ? (
          <div className="text-red-500 text-xs">
            {z.treeifyError(props.entity.error).errors?.[0]}
          </div>
        ) : null}
      </div>
    );
  }
);
