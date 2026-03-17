import {
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint({
  name: 'MatchPassword',
  async: false,
})
export class MatchPassword implements ValidatorConstraintInterface {
  validate(confirmPassword: string, args: ValidationArguments) {
    const password = (args.object as any)[args.constraints[0]];

    if (confirmPassword !== password) return false;

    return true;
  }
  defaultMessage(): string {
    return 'Password y confirmacion no coinciden';
  }
}
