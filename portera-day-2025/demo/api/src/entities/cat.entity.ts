import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { CatBreed } from '../enums/cat-breed.enum';

@Entity()
export class Cat {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  age: number;

  @Column()
  image: string;

  @Column()
  breed: CatBreed;

  @Column({
    default: 'available'
  })
  status: string;
}
