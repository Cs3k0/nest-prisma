import { PartialType } from '@nestjs/mapped-types';
import { CreateMyuserDto } from './create-myuser.dto';

export class UpdateMyuserDto extends PartialType(CreateMyuserDto) {}
