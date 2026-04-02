import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
export declare class TaskService {
    private tasks;
    findALL(): {
        id: number;
        title: string;
        isCompleted: boolean;
    }[];
    findById(id: number): {
        id: number;
        title: string;
        isCompleted: boolean;
    };
    create(dto: CreateTaskDto): {
        id: number;
        title: string;
        isCompleted: boolean;
    }[];
    update(id: number, dto: UpdateTaskDto): {
        id: number;
        title: string;
        isCompleted: boolean;
    };
    patchUpdate(id: number, dto: Partial<UpdateTaskDto>): {
        id: number;
        title: string;
        isCompleted: boolean;
    };
    delete(id: number): {
        id: number;
        title: string;
        isCompleted: boolean;
    };
}
