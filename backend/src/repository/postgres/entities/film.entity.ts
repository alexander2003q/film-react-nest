import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { commaSeparatedListTransformer } from './comma-separated-list.transformer';
import { Schedule } from './schedule.entity';

@Entity('films')
export class Film {
  @PrimaryGeneratedColumn('uuid')
  declare id: string;

  @Column('double precision')
  declare rating: number;

  @Column()
  declare director: string;

  @Column('text', { transformer: commaSeparatedListTransformer })
  declare tags: string[];

  @Column()
  declare image: string;

  @Column()
  declare cover: string;

  @Column()
  declare title: string;

  @Column()
  declare about: string;

  @Column()
  declare description: string;

  @OneToMany(() => Schedule, (schedule) => schedule.film, {
    cascade: true,
  })
  declare schedule: Schedule[];
}
