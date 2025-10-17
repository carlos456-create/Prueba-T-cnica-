<?php

namespace App\Controller;

use App\Entity\Task;
use App\Repository\TaskRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;

/**
 * @Route("/api/tasks")
 */
class TaskController extends AbstractController
{
    private $em;
    private $taskRepository;

    public function __construct(EntityManagerInterface $em, TaskRepository $taskRepository)
    {
        $this->em = $em;
        $this->taskRepository = $taskRepository;
    }

    /**
     * @Route("", name="task_list", methods={"GET"})
     */
    public function index(): JsonResponse
    {
        $tasks = $this->taskRepository->findAll();

        $tasksArray = array_map(function($task) {
            return [
                'id' => $task->getId(),
                'title' => $task->getTitle(),
                'description' => $task->getDescription(),
                'status' => $task->getStatus(),
                'createdAt' => $task->getCreatedAt()->format('Y-m-d H:i:s'),
            ];
        }, $tasks);

        return $this->json($tasksArray);
    }

    /**
     * @Route("", name="task_create", methods={"POST"})
     */
    public function create(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);

        if (!isset($data['title']) || empty($data['title'])) {
            return $this->json(['error' => 'El título es obligatorio'], 400);
        }

        $status = $data['status'] ?? 'pendiente';
        if (!in_array($status, ['pendiente', 'en_progreso', 'completada'])) {
            return $this->json(['error' => 'Estado inválido'], 400);
        }

        $task = new Task();
        $task->setTitle($data['title']);
        $task->setDescription($data['description'] ?? null);
        $task->setStatus($status);
        $task->setCreatedAt(new \DateTime());

        $this->em->persist($task);
        $this->em->flush();

        return $this->json([
            'id' => $task->getId(),
            'title' => $task->getTitle(),
            'description' => $task->getDescription(),
            'status' => $task->getStatus(),
            'createdAt' => $task->getCreatedAt()->format('Y-m-d H:i:s'),
        ], 201);
    }

    /**
     * @Route("/{id}", name="task_update", methods={"PUT"})
     */
    public function update(int $id, Request $request): JsonResponse
    {
        $task = $this->taskRepository->find($id);
        if (!$task) {
            return $this->json(['error' => 'Tarea no encontrada'], 404);
        }

        $data = json_decode($request->getContent(), true);

        if (isset($data['title'])) {
            $task->setTitle($data['title']);
        }

        if (isset($data['description'])) {
            $task->setDescription($data['description']);
        }

        if (isset($data['status']) && in_array($data['status'], ['pendiente', 'en_progreso', 'completada'])) {
            $task->setStatus($data['status']);
        }

        $this->em->flush();

        return $this->json([
            'id' => $task->getId(),
            'title' => $task->getTitle(),
            'description' => $task->getDescription(),
            'status' => $task->getStatus(),
            'createdAt' => $task->getCreatedAt()->format('Y-m-d H:i:s'),
        ]);
    }

    /**
     * @Route("/{id}", name="task_delete", methods={"DELETE"})
     */
    public function delete(int $id): JsonResponse
    {
        $task = $this->taskRepository->find($id);
        if (!$task) {
            return $this->json(['error' => 'Tarea no encontrada'], 404);
        }

        $this->em->remove($task);
        $this->em->flush();

        return $this->json(['message' => 'Tarea eliminada']);
    }
}
