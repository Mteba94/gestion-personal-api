import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DepartamentoModule } from './departamento/departamento.module';
import { EmpleadoModule } from './empleado/empleado.module';

@Module({
  imports: [
    // Configuración global
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // Configuración de TypeORM
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('DB_HOST'),
        port: parseInt(configService.get('DB_PORT') || '5432'),
        username: configService.get('DB_USERNAME'),
        password: configService.get('DB_PASSWORD'),
        database: configService.get('DB_NAME'),
        autoLoadEntities: true, // Carga automáticamente las entidades
        synchronize: (configService.get('NODE_ENV') ?? 'development') === 'development',
        logging: (configService.get('NODE_ENV') ?? 'development') === 'development',
      }),
      inject: [ConfigService],
    }),

    DepartamentoModule,

    EmpleadoModule,
  ],
  controllers: [
    
  ],
  providers: [

  ],
})
export class AppModule {}
