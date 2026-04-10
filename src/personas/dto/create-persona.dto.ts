export class CreatePersonaDto {
  readonly ci: string;
  readonly nombres: string;
  readonly primerApellido: string;
  readonly segundoApellido: string;
  readonly fechaNacimiento: Date;
}
