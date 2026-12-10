import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";


// interface for the User
export interface User {
    id: number;
    email_address: string;
    username: string;
    phone_number: string;
    created_at?: string;  
}

export interface LoginUserRequest{
  email_address: string;
  password: string;
}
export interface LoginUserResponse{
  session_id: string;
  access_token: string;
  access_token_expires_at: string;
  refresh_token: string;
  refresh_token_expires_at: string;
  user: User;
}
  
export interface CreateUserRequest {
    email_address: string;
    username: string;
    phone_number: string;
    password: string;
}
  
export interface UpdateUserRequest {
    id: number;
    email_address?: string;
    username?: string;
    phone_number?: string;
}

// page and size parameters for pagination
export interface ListUsersParams {
    page_id: number;
    page_size: number;
  }

export const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({
      baseUrl: 'http://localhost:8080',
    }),
    tagTypes: ['User'],
    endpoints: (builder) => ({
      // Fetch list of users
      getUsersList: builder.query<User[], ListUsersParams>({
        query: ({page_id, page_size}) => `/users/getUsersList?page_id=${page_id}&page_size=${page_size}`
      }),
      // Fetch a user by ID
      getUser: builder.query<User, number>({
        query: (id) => `/users/getUser?id=${id}`,
        providesTags: (result, error, id) => [{ type: 'User', id }],
      }),

      // Create a new user/ signUp
      createUser: builder.mutation<User, CreateUserRequest>({
        query: (newUser) => ({
          url: '/users',
          method: 'POST',
          body: newUser,
        })
      }),

      // login
      login: builder.mutation<any, LoginUserRequest>({
        query: ({email_address, password}) => ({
          url: '/users/login',
          method: 'POST',
          body: {email_address, password}
        })
      }),

      // Update a user
      updateUser: builder.mutation<User, UpdateUserRequest>({
        query: (updatedUser) => ({
          url: '/users/updateUser',
          method: 'PUT',
          body: updatedUser,
        }),
      }),

      // Delete a user
      deleteUser: builder.mutation<void, number>({
        query: (id) => ({
          url: `/users/deleteUser/${id}`,
          method: 'DELETE',
        }),
      }),
    }),
  });
  

export const {
  useGetUsersListQuery,
  useGetUserQuery,
  useCreateUserMutation,
  useLoginMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
} = apiSlice