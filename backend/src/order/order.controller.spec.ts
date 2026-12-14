import { BadRequestException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { OrderController } from './order.controller';
import { OrderDto } from './dto/order.dto';
import { OrderService } from './order.service';

describe('OrderController', () => {
  let controller: OrderController;
  let service: jest.Mocked<Pick<OrderService, 'create'>>;

  beforeEach(async () => {
    service = { create: jest.fn() };
    const module = await Test.createTestingModule({
      controllers: [OrderController],
      providers: [{ provide: OrderService, useValue: service }],
    }).compile();

    controller = module.get(OrderController);
  });

  it('passes a complete order to OrderService and returns its result', async () => {
    const order = createOrder();
    const response = {
      total: 1,
      items: [
        {
          id: 'ticket-id',
          film: 'film-id',
          session: 'session-id',
          daytime: '2024-06-28T07:00:53.000Z',
          row: 1,
          seat: 2,
          price: 350,
        },
      ],
    };
    service.create.mockResolvedValue(response);

    await expect(controller.create(order)).resolves.toEqual(response);
    expect(service.create).toHaveBeenCalledWith(order);
  });

  it('accepts the legacy array form of the request body', async () => {
    const tickets = createOrder().tickets;
    service.create.mockResolvedValue({ total: 0, items: [] });

    await controller.create(tickets);

    expect(service.create).toHaveBeenCalledWith(tickets);
  });

  it('propagates validation failures from OrderService', async () => {
    service.create.mockRejectedValue(new BadRequestException());

    await expect(controller.create(createOrder())).rejects.toBeInstanceOf(
      BadRequestException,
    );
  });
});

function createOrder(): OrderDto {
  return {
    email: 'test@example.com',
    phone: '+70000000000',
    tickets: [
      {
        film: 'film-id',
        session: 'session-id',
        row: 1,
        seat: 2,
      },
    ],
  };
}
