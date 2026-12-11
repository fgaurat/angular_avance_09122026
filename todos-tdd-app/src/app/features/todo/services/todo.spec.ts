import { TestBed } from '@angular/core/testing';
import { TodoService } from './todo';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { environment } from '../../../../environments/environment';
import { NewTodo, Todo, Todos } from '../models/todo';

describe('Todo', () => {
  let service: TodoService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(TodoService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('get empty list of todos', () => {
    expect(service.todos()).toEqual([]);
  });

  describe('test findAll', () => {
    it('get request', () => {
      //  Arrange
      //  Act
      service.findAll();

      //  Assert
      const req = httpTesting.expectOne(`${environment.baseUrl}/todos`);
      expect(req.request.method).toBe('GET');
      req.flush([]);
    });

    it('GET 3 todos', () => {
      const todos: Todos = [
        {
          userId: 1,
          id: 5,
          title: 'laboriosam mollitia et enim quasi adipisci quia provident illum',
          completed: false,
        },
        {
          userId: 1,
          id: 6,
          title: 'qui ullam ratione quibusdam voluptatem quia omnis',
          completed: false,
        },
        {
          userId: 1,
          id: 7,
          title: 'illo expedita consequatur quia in',
          completed: false,
        },
      ];
      // Arrange
      service.findAll()
      
      // Act
      const req = httpTesting.expectOne(`${environment.baseUrl}/todos`)
      req.flush(todos)

      // Assert
      expect(service.todos()).toEqual(todos)

    });



  });


  describe('save',()=>{
    
    it('save todo with post request',()=>{
      const newTodo:NewTodo = {title:"New Todo",completed:false}
      const savedTodo:Todo = {id:12,userId:1,...newTodo}

      service.save(newTodo)

      const req = httpTesting.expectOne(`${environment.baseUrl}/todos`);
      expect(req.request.method).toBe("POST")
      expect(req.request.body).toEqual(newTodo)
      
      req.flush(savedTodo)

      expect(service.todos()).toEqual([savedTodo]);



    })

  });
});
