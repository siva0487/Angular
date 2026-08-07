import { v4 as uuid } from 'uuid';

export class TokenGenerator {

  static generate(): string {
    return uuid().replace(/-/g, '').substring(0, 12).toUpperCase();
  }

}