import asyncio
import httpx
import time
import argparse
from typing import List, Dict

async def send_request(client: httpx.AsyncClient, url: Dict[str, str], results: List[float], errors: List[str], quiet: bool = False):
    """Sends a single GET request and records the latency or error."""
    start_time = time.perf_counter()
    try:
        response = await client.get(url['url'])
        latency = time.perf_counter() - start_time
        if response.status_code == 200:
            results.append(latency)
            if not quiet:
                print(f"[SUCCESS] {response.status_code} | Latency: {latency*1000:.2f}ms")
        else:
            errors.append(f"HTTP {response.status_code}")
            if not quiet:
                print(f"[FAILURE] HTTP {response.status_code}")
    except Exception as e:
        err_msg = str(type(e).__name__)
        errors.append(err_msg)
        if not quiet:
            print(f"[ERROR] {err_msg}")

async def stress_test(url: str, total_requests: int, concurrency: int, quiet: bool = False):
    """Orchestrates the stress test with a specified target and concurrency."""
    print(f"\n[STRESS TEST STARTING]")
    print(f"Target: {url}")
    print(f"Total Requests: {total_requests}")
    print(f"Concurrency: {concurrency}")
    if quiet:
        print("Mode: Quiet (Summary only)\n")
    else:
        print("Mode: Real-time Logging\n")

    results = []
    errors = []
    
    # Using a semaphore to control concurrency
    semaphore = asyncio.Semaphore(concurrency)

    async def sem_request(client, url_dict):
        async with semaphore:
            await send_request(client, url_dict, results, errors, quiet)

    start_time = time.perf_counter()
    
    async with httpx.AsyncClient(timeout=10.0) as client:
        tasks = [sem_request(client, {'url': url}) for _ in range(total_requests)]
        await asyncio.gather(*tasks)

    total_time = time.perf_counter() - start_time
    
    # Calculate Statistics
    success_count = len(results)
    error_count = len(errors)
    avg_latency = sum(results) / success_count if success_count > 0 else 0
    rps = total_requests / total_time if total_time > 0 else 0

    print("-" * 30)
    print(f"Total Time:     {total_time:.2f}s")
    print(f"Requests/sec:   {rps:.2f}")
    print(f"Successful:     {success_count}")
    print(f"Failed:         {error_count}")
    if success_count > 0:
        print(f"Avg Latency:    {avg_latency*1000:.2f}ms")
    
    if errors:
        error_summary = {}
        for err in errors:
            error_summary[err] = error_summary.get(err, 0) + 1
        print("\nError Summary:")
        for err, count in error_summary.items():
            print(f"  - {err}: {count}")
    print("-" * 30)

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Professional Website Stress Tester")
    parser.add_argument("--url", required=True, help="The target URL to test")
    parser.add_argument("--requests", type=int, default=1000, help="Total number of requests to send")
    parser.add_argument("--concurrency", type=int, default=100, help="Number of concurrent requests")
    parser.add_argument("--quiet", action="store_true", help="Only show the final summary")
    
    args = parser.parse_args()
    
    try:
        asyncio.run(stress_test(args.url, args.requests, args.concurrency, args.quiet))
    except KeyboardInterrupt:
        print("\nTest interrupted by user.")
