import { IsOptional, IsString, IsInt, IsPhoneNumber } from 'class-validator';

export class CreateGuestDto {
  @IsOptional()
  @IsInt()
  event_id?: number;

  @IsOptional()
  @IsString()
  relation?: string;

  @IsOptional()
  @IsString()
  @IsPhoneNumber('IL') // change country if needed
  phone?: string;

  @IsOptional()
  @IsInt()
  estimated_guests?: number;

  @IsOptional()
  @IsInt()
  actual_guests?: number;

  @IsOptional()
  @IsString()
  custom_message?: string;

  @IsOptional()
  @IsString()
  first_name?: string;

  @IsOptional()
  @IsString()
  last_name?: string;

  @IsOptional()
  @IsInt()
  response_status_id?: number;
}
