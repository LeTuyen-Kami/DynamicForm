import { createBuilder } from "@coltorapps/builder";
import { textFieldEntity } from "./entities/text-field";
import { selectFieldEntity } from "./entities/select-field";
import { textareaFieldEntity } from "./entities/textarea-field";
import { numberFieldEntity } from "./entities/number-field";
import { emailFieldEntity } from "./entities/email-field";
import { passwordFieldEntity } from "./entities/password-field";
import { dateFieldEntity } from "./entities/date-field";
import { checkboxFieldEntity } from "./entities/checkbox-field";
import { radioFieldEntity } from "./entities/radio-field";
import { fileFieldEntity } from "./entities/file-field";
import { checkboxGridEntity } from "./entities/checkbox-grid";
import { multipleChoiceGridEntity } from "./entities/multiple-choice-grid";
import { phoneFieldEntity } from "./entities/phone-field";
import { autocompleteFieldEntity } from "./entities/autocomplete-field";
import { checkboxGroupFieldEntity } from "./entities/checkbox-group-field";
import { switchFieldEntity } from "./entities/switch-field";
import { timeFieldEntity } from "./entities/time-field";
import { ratingFieldEntity } from "./entities/rating-field";
import { colorpickerFieldEntity } from "./entities/colorpicker-field";

export const formBuilder = createBuilder({
  entities: [
    textFieldEntity,
    selectFieldEntity,
    textareaFieldEntity,
    numberFieldEntity,
    emailFieldEntity,
    passwordFieldEntity,
    dateFieldEntity,
    checkboxFieldEntity,
    radioFieldEntity,
    fileFieldEntity,
    checkboxGridEntity,
    multipleChoiceGridEntity,
    phoneFieldEntity,
    autocompleteFieldEntity,
    checkboxGroupFieldEntity,
    switchFieldEntity,
    timeFieldEntity,
    ratingFieldEntity,
    colorpickerFieldEntity,
  ],
});
