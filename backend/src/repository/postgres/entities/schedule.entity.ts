import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { commaSeparatedListTransformer } from './comma-separated-list.transformer';
import { Film } from './film.entity';

@Entity('schedules')
export class Schedule {
  @PrimaryGeneratedColumn('uuid')
  declare id: string;

  @Column()
  declare daytime: string;

  @Column('integer')
  declare hall: number;

  @Column('integer')
  declare rows: number;

  @Column('integer')
  declare seats: number;

  @Column('double precision')
  declare price: number;

  @Column('text', { transformer: commaSeparatedListTransformer })
  declare taken: string[];

  @ManyToOne(() => Film, (film) => film.schedule, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'filmId' })
  declare film: Film;
}
