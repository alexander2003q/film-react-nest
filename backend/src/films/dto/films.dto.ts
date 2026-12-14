import { ListResponseDto } from '../../common/dto/list-response.dto';

export class FilmDto {
  declare id: string;
  declare rating: number;
  declare director: string;
  declare tags: string[];
  declare title: string;
  declare about: string;
  declare description: string;
  declare image: string;
  declare cover: string;
}

export class ScheduleDto {
  declare id: string;
  declare daytime: string;
  declare hall: number;
  declare rows: number;
  declare seats: number;
  declare price: number;
  declare taken: string[];
}

export class FilmWithScheduleDto extends FilmDto {
  declare schedule: ScheduleDto[];
}

export class FilmsResponseDto extends ListResponseDto<FilmDto> {}

export class ScheduleResponseDto extends ListResponseDto<ScheduleDto> {}
