/** Тип сообщения: ответ, сообщение или индикатор набора текста */
export type MessageType = 'response' | 'message' | 'typing';

/** Автор сообщения */
export interface Author {
  name: string;
}

/** Сообщение в истории чата */
export interface Message {
  /** Уникальный идентификатор сообщения */
  id: string;
  /** Автор сообщения */
  from: Author;
  /** Тип сообщения */
  type: MessageType;
  /** Время публикации */
  time: string;
  /** Текст сообщения (может отсутствовать для типа typing) */
  text?: string;
}
