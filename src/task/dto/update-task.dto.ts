import { IsBoolean, IsNotEmpty, IsOptional, IsString, Length, MaxLength, MinLength } from "class-validator";

export class UpdateTaskDto {
    @Length(3 /*минимальная длина*/, 10 /*максимальная длина*/)
    @IsString() //проверку на тип данных
    @IsNotEmpty() //не позволяет проходить пустой строке
    title: string;
    @IsBoolean()
    isCompleted: boolean

    @IsString()
    @IsOptional() //указывает что необязательное поле 
    description: string
}