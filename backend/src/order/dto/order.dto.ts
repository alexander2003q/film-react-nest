import { ListResponseDto } from '../../common/dto/list-response.dto';

export class TicketPlaceDto {
  declare film: string;
  declare session: string;
  declare row: number;
  declare seat: number;
}

export class CreateTicketDto extends TicketPlaceDto {
  declare daytime?: string;
  declare price?: number;
}

export class TicketDto extends TicketPlaceDto {
  declare daytime: string;
  declare price: number;
}

export class OrderDto {
  declare email: string;
  declare phone: string;
  declare tickets: CreateTicketDto[];
}

export class OrderResultDto extends TicketDto {
  declare id: string;
}

export class OrderResponseDto extends ListResponseDto<OrderResultDto> {}
