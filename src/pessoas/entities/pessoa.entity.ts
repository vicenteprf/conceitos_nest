import { IsEmail } from "class-validator";
import { RecadoEntity } from '../../recados/entities/recado.entity.js'
import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany
} from "typeorm";

@Entity()
export class Pessoa {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  @IsEmail()
  email: string;

  @Column({ length: 255 })
  passwordHash: string;

  @Column({ length: 100 })
  nome: string;

  @CreateDateColumn()
  createdAt?: Date;

  @UpdateDateColumn()
  updatedAt?: Date;

  //Uma pessoa pode ter enviado muitos recados (como "de")
  //Esses recados são relacionados ao campo "de" na entidade recado
  @OneToMany(() => RecadoEntity, recado => recado.de)
  recadoEnviados: RecadoEntity[];

  //Uma pessoa pode ter recebido muitos recados (como "para")
  //Esses recados são relacionados ao campo "para" na entidade recado
  @OneToMany(() => RecadoEntity, recado => recado.para)
  recadoRecebidos: RecadoEntity[];
}
