import { NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { FilmsController } from './films.controller';
import { FilmsService } from './films.service';

describe('FilmsController', () => {
  let controller: FilmsController;
  let service: jest.Mocked<Pick<FilmsService, 'findAll' | 'findSchedule'>>;

  beforeEach(async () => {
    service = {
      findAll: jest.fn(),
      findSchedule: jest.fn(),
    };
    const module = await Test.createTestingModule({
      controllers: [FilmsController],
      providers: [{ provide: FilmsService, useValue: service }],
    }).compile();

    controller = module.get(FilmsController);
  });

  it('returns the films supplied by FilmsService', async () => {
    const response = { total: 1, items: [createFilm()] };
    service.findAll.mockResolvedValue(response);

    await expect(controller.findAll()).resolves.toEqual(response);
    expect(service.findAll).toHaveBeenCalledTimes(1);
  });

  it('passes the film identifier to the schedule service method', async () => {
    const response = { total: 0, items: [] };
    service.findSchedule.mockResolvedValue(response);

    await expect(controller.findSchedule('film-id')).resolves.toEqual(response);
    expect(service.findSchedule).toHaveBeenCalledWith('film-id');
  });

  it('propagates errors returned while loading a schedule', async () => {
    service.findSchedule.mockRejectedValue(new NotFoundException());

    await expect(controller.findSchedule('missing')).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });
});

function createFilm() {
  return {
    id: 'film-id',
    rating: 8.5,
    director: 'Director',
    tags: ['Drama'],
    title: 'Film',
    about: 'About',
    description: 'Description',
    image: '/film.jpg',
    cover: '/cover.jpg',
  };
}
