import {
  IsNotEmpty,
  IsString,
  Length,
  MaxLength,
  MinLength,
  IsOptional,
  IsBoolean,
  IsNumber,
  IsPositive,
  IsInt,
  IsArray,
  Matches,
  IsUrl,
} from 'class-validator';

export class CreateTaskDto {
  @IsString() //проверку на тип данных
  @IsNotEmpty() //не позволяет проходить пустой строке
  @MinLength(3, {
    message: 'Длина названия не должна быть короче стрёх символов',
  }) //минимальная длина
  @MaxLength(10) //максимальная длина
  @Length(3 /*минимальная длина*/, 10 /*максимальная длина*/)
  title: string;

  @IsBoolean()
  isCompleted: boolean;

  @IsString()
  @IsOptional() //указывает что необязательное поле
  description: string;

  @IsOptional()
  @IsPositive() //должно быть положительным
  @IsInt() //Должно быть целым числом
  priority: number;

  @IsOptional()
  @IsArray()
  @IsString()
  tags: string[];

  @IsString()
  @MinLength(6)
  @Matches(/^(?=.*[A-Z])(?=.*[0-9]).+$/, {
    message:
      'Пароль должен содержать хотя бы одну заглавную букву и одну цифру',
  })
  password: string;

  @IsUrl(
    {
      protocols: ['https'],
      
    },
    { message: 'Неуорректный формат URL' },
  )
  websuteUrl: string;
}
