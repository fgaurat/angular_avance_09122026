import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TodoList } from './todo-list';
import { TodoService } from '../../services/todo';
import { signal } from '@angular/core';
import { Todos } from '../../models/todo';

const TODOS: Todos = [
  {
    userId: 1,
    id: 9,
    title: 'molestiae perspiciatis ipsa',
    completed: false,
  },
  {
    userId: 1,
    id: 10,
    title: 'illo est ratione doloremque quia maiores aut',
    completed: true,
  },
  {
    userId: 1,
    id: 11,
    title: 'vero rerum temporibus dolor',
    completed: true,
  },
];

interface FakeService {
  todos: ReturnType<typeof signal<Todos>>;
  completedTodos: ReturnType<typeof signal<Todos>>;
  findAll: ReturnType<typeof vi.fn>;
  deletePerformance: ReturnType<typeof vi.fn>;
  deleteFreshness: ReturnType<typeof vi.fn>;
}

describe('TodoList', () => {
  let component: TodoList;
  let fixture: ComponentFixture<TodoList>;
  let el: HTMLElement;

  let fakeService: FakeService;

  beforeEach(async () => {
    fakeService = {
      todos: signal<Todos>(TODOS),
      completedTodos: signal<Todos>([TODOS[0]]),
      findAll: vi.fn(),
      deletePerformance: vi.fn(),
      deleteFreshness: vi.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [TodoList],
      providers: [{ provide: TodoService, useValue: fakeService }],
    }).compileComponents();

    fixture = TestBed.createComponent(TodoList);
    el = fixture.nativeElement
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('asks the service to load the todos', () => {
    expect(fakeService.findAll).toHaveBeenCalledOnce();
  });

  it('render 3 todos',()=>{

    const rows = el.querySelectorAll('tbody>tr') 
    expect(rows).toHaveLength(3)
  })
});
